package com.example.backend.service.dca;

import com.example.backend.domain.entity.customer.CustomerAccount;
import com.example.backend.domain.entity.customer.CustomerPriorityScore;
import com.example.backend.domain.entity.dca.CasePriorityScore;
import com.example.backend.domain.entity.dca.Dca;
import com.example.backend.domain.entity.dca.DcaCapacity;
import com.example.backend.domain.entity.dca.DcaCase;
import com.example.backend.domain.enums.dca.CaseStatus;
import com.example.backend.dto.request.dca.CaseAssignmentCommitRequest;
import com.example.backend.repository.customer.CustomerAccountRepository;
import com.example.backend.repository.customer.CustomerPriorityScoreRepository;
import com.example.backend.repository.dca.CasePriorityScoreRepository;
import com.example.backend.repository.dca.DcaCapacityRepository;
import com.example.backend.repository.dca.DcaCaseRepository;
import com.example.backend.repository.dca.DcaRepository;
import com.example.backend.service.sla.CaseSlaService;
import com.example.backend.service.sla.SopActionSlaService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CaseAssignmentCommitService {

    private final DcaRepository dcaRepository;
    private final DcaCaseRepository dcaCaseRepository;
    private final CasePriorityScoreRepository casePriorityScoreRepository;
    private final CustomerAccountRepository customerAccountRepository;
    private final CustomerPriorityScoreRepository customerPriorityScoreRepository;
    private final DcaCapacityRepository dcaCapacityRepository;

    private final CaseSlaService caseSlaService;
    private final SopActionSlaService sopActionSlaService;
    private final PriorityEngineService priorityEngineService;

    /**
     * FINAL COMMIT — SINGLE WRITE ENTRY POINT
     */
    @Transactional("dcaTransactionManager")
    public void commit(CaseAssignmentCommitRequest request) {

        if (request == null || request.batches() == null || request.batches().isEmpty()) {
            throw new IllegalArgumentException("No DCA batches provided");
        }

        LocalDate currentMonth = LocalDate.now().withDayOfMonth(1);

        for (CaseAssignmentCommitRequest.DcaCaseBatch batch : request.batches()) {

            // 1️⃣ VALIDATE DCA
            Dca dca = dcaRepository.findById(batch.dcaId())
                    .orElseThrow(() ->
                            new IllegalArgumentException("Invalid DCA ID: " + batch.dcaId())
                    );

            // 2️⃣ FETCH & LOCK CAPACITY
            DcaCapacity capacity =
                    dcaCapacityRepository
                            .findByDcaDcaIdAndMonth(dca.getDcaId(), currentMonth)
                            .orElseThrow(() ->
                                    new IllegalStateException(
                                            "DCA capacity not configured for month=" + currentMonth
                                    )
                            );

            for (Long accountId : batch.accountIds()) {

                // 3️⃣ PREVENT DOUBLE ASSIGNMENT
                if (dcaCaseRepository.existsByAccountId(accountId)) {
                    throw new IllegalStateException("Account already assigned: " + accountId);
                }

                // 4️⃣ CHECK CAPACITY
                if (capacity.getAllocatedCases() >= capacity.getMaxCases()) {
                    throw new IllegalStateException(
                            "DCA capacity exceeded for DCA ID: " + dca.getDcaId()
                    );
                }

                // 5️⃣ FETCH ACCOUNT
                CustomerAccount account =
                        customerAccountRepository.findById(accountId)
                                .orElseThrow(() ->
                                        new IllegalArgumentException("Invalid accountId: " + accountId)
                                );

                // ===============================
                // 6️⃣ CREATE DCA_CASE
                // ===============================
                DcaCase dcaCase = new DcaCase();
                dcaCase.setAccountId(accountId);
                dcaCase.setDca(dca);
                dcaCase.setCaseStatus(CaseStatus.Open);

                dcaCaseRepository.save(dcaCase);

                // ===============================
                // 7️⃣ GENERATE CASE SLA
                // ===============================
                caseSlaService.generateCaseSla(dcaCase, account);

                // ===============================
                // 8️⃣ GENERATE SOP ACTION SLAs
                // ===============================
                sopActionSlaService.generateActionSlas(dcaCase, account);

                // ===============================
                // 9️⃣ INSERT INITIAL CASE PRIORITY
                // ===============================
                CustomerPriorityScore staticPriority =
                        customerPriorityScoreRepository
                                .findTopByCustomerCustomerIdOrderByEffectiveDateDesc(
                                        account.getCustomer().getCustomerId()
                                )
                                .orElseThrow(() ->
                                        new IllegalStateException(
                                                "Static priority missing for customerId="
                                                        + account.getCustomer().getCustomerId()
                                        )
                                );

                CasePriorityScore cps = new CasePriorityScore();
                cps.setDcaCase(dcaCase);
                cps.setScore(staticPriority.getScore());
                cps.setReason(
                        Map.of(
                                "source", "commit",
                                "static_priority", staticPriority.getScore()
                        )
                );

                casePriorityScoreRepository.save(cps);

                // ===============================
                // 🔴 10️⃣ UPDATE DCA CAPACITY
                // ===============================
                capacity.setAllocatedCases(capacity.getAllocatedCases() + 1);
                dcaCapacityRepository.save(capacity);
            }
        }

        // ===============================
        // 11️⃣ RECOMPUTE DYNAMIC PRIORITY
        // ===============================
        priorityEngineService.recomputeDynamicPriorities();
    }
}
