package com.trendivo.auth;

public record SignInRequest(String username, String password, String role) {}
