package com.trendivo.model;

import com.trendivo.auth.Role;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document("users")
public class UserDocument {

  @Id private String id;

  private String username;

  @Field("passwordHash")
  private String passwordHash;

  private Role role;

  private boolean profilePageSet;

  public UserDocument() {}

  public UserDocument(String username, String passwordHash, Role role) {
    this.username = username;
    this.passwordHash = passwordHash;
    this.role = role;
    this.profilePageSet = false;
  }

  public String getId() {
    return id;
  }

  public String getUsername() {
    return username;
  }

  public String getPasswordHash() {
    return passwordHash;
  }

  public Role getRole() {
    return role;
  }

  public boolean getProfilePageSet() { return profilePageSet;}

}
