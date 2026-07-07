package com.trendivo.repository;

import com.trendivo.auth.Role;
import com.trendivo.model.UserDocument;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository extends MongoRepository<UserDocument, String> {

  Optional<UserDocument> findByUsername(String username);

  Optional<UserDocument> findByUsernameAndRole(String username, Role role);
}
