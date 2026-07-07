package com.trendivo.controller;

import com.trendivo.auth.Role;
import com.trendivo.auth.SignInRequest;
import com.trendivo.model.UserDocument;
import com.trendivo.repository.UserRepository;
import java.util.Locale;
import java.util.Map;
import org.springframework.core.env.Environment;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/signin")
public class SignInController {

  private final Environment environment;
  private final UserRepository userRepository;
  private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

  public SignInController(Environment environment, UserRepository userRepository) {
    this.environment = environment;
    this.userRepository = userRepository;
  }

  @PostMapping
  public ResponseEntity<Map<String, Object>> signIn(@RequestBody(required = false) SignInRequest request) {
    if (request == null
        || isBlank(request.username())
        || isBlank(request.password())
        || isBlank(request.role())) {
      return error(HttpStatus.BAD_REQUEST, "Username, password, and role are required");
    }

    Role role = parseRole(request.role());
    if (role == null) {
      return error(HttpStatus.BAD_REQUEST, "Role must be admin or standard");
    }

    if (isBlank(environment.getProperty("MONGODB_URI"))) {
      return error(HttpStatus.SERVICE_UNAVAILABLE, "Authentication datastore is not connected");
    }

    try {
      UserDocument user = userRepository.findByUsername(request.username().trim()).orElse(null);
      boolean roleMatches = user != null && role == user.getRole();
      boolean passwordMatches =
          roleMatches && passwordEncoder.matches(request.password(), user.getPasswordHash());

      if (!passwordMatches) {
        return error(HttpStatus.UNAUTHORIZED, "Invalid username, password, or role");
      }

      return ResponseEntity.ok(
          Map.of(
              "status",
              "ok",
              "message",
              "Signed in successfully",
              "user",
              Map.of("id", user.getId(), "username", user.getUsername(), "role", user.getRole())));
    } catch (DataAccessException error) {
      return error(HttpStatus.SERVICE_UNAVAILABLE, "Authentication datastore is not connected");
    } catch (RuntimeException error) {
      return error(HttpStatus.INTERNAL_SERVER_ERROR, "Sign-in failed");
    }
  }

  private static boolean isBlank(String value) {
    return value == null || value.trim().isEmpty();
  }

  private static Role parseRole(String value) {
    try {
      return Role.valueOf(value.trim().toLowerCase(Locale.ROOT));
    } catch (IllegalArgumentException error) {
      return null;
    }
  }

  private static ResponseEntity<Map<String, Object>> error(HttpStatus status, String message) {
    return ResponseEntity.status(status).body(Map.of("status", "error", "message", message));
  }
}
