package com.trendivo.auth;

import com.trendivo.model.UserDocument;
import com.trendivo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class UserSeeder implements CommandLineRunner {

  private final UserRepository userRepository;
  private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

  public UserSeeder(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  @Override
  public void run(String... args) {
    if (userRepository.count() > 0) {
      return;
    }

    userRepository.save(new UserDocument("admin", passwordEncoder.encode("admin123"), Role.admin));
    userRepository.save(
        new UserDocument("standard", passwordEncoder.encode("password123"), Role.standard));
  }
}
