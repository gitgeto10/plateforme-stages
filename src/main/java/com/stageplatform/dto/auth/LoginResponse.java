package com.stageplatform.dto.auth;

public class LoginResponse {
    private boolean success;
    private String message;
    private Long userId;
    private String login;
    private String role;
    private Long accountId;

    public LoginResponse() {}

    public LoginResponse(boolean success, String message, Long userId, String login, String role, Long accountId) {
        this.success = success;
        this.message = message;
        this.userId = userId;
        this.login = login;
        this.role = role;
        this.accountId = accountId;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Long getAccountId() { return accountId; }
    public void setAccountId(Long accountId) { this.accountId = accountId; }
}
