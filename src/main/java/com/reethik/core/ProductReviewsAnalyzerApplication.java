package com.reethik.core;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

/**
 * Main entry point for the Product Reviews Analyzer Spring Boot application.
 * This class uses the @SpringBootApplication annotation to enable auto-configuration,
 * component scanning, and a built-in web server.
 */
@SpringBootApplication
@ComponentScan(basePackages = "com.reethik.core")
public class ProductReviewsAnalyzerApplication {

    public static void main(String[] args) {
        // Run the Spring Boot application
        SpringApplication.run(ProductReviewsAnalyzerApplication.class, args);
    }
}
