package com.camflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class CamflowBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(CamflowBackendApplication.class, args);
    }
}
