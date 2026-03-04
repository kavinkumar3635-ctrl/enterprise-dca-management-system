export const loginMock = (role) => {
  if (role === "FEDEX") {
    return { token: "fake-jwt-token", role: "FEDEX" };
  }

  if (role === "DCA") {
    return { token: "fake-jwt-token", role: "DCA" };
  }

  throw new Error("Invalid role");
};
