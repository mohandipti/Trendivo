package com.trendivo.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/monitor")
public class MonitorController {

  @PostMapping
  public Map<String, String> startMonitoring() {
    return Map.of("status", "ok", "message", "Monitoring started");
  }
}
