package com.stageplatform.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@DisplayName("Tests du contrôleur d'authentification")
class AuthControllerTest {

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    @DisplayName("GET /api/auth/roles doit retourner 200 OK")
    void testGetRoles() {
        // When
        ResponseEntity<String> response = restTemplate.getForEntity("/api/auth/roles", String.class);
        
        // Then
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue(response.getBody().contains("role") || response.getBody().contains("["));
    }

    @Test
    @DisplayName("GET /api/auth/domains doit retourner 200 OK")
    void testGetDomains() {
        // When
        ResponseEntity<String> response = restTemplate.getForEntity("/api/auth/domains", String.class);
        
        // Then
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
    }
    
    @Test
    @DisplayName("GET /api/auth/diplomas doit retourner 200 OK")
    void testGetDiplomas() {
        // When
        ResponseEntity<String> response = restTemplate.getForEntity("/api/auth/diplomas", String.class);
        
        // Then
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
    }
}