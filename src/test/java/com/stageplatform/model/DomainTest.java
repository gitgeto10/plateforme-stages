package com.stageplatform.model;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DomainTest {
    
    @Test
    void testDomainCreation() {
        Domain domain = new Domain();
        domain.setId(1L);
        domain.setName("Informatique");
        
        assertEquals(1L, domain.getId());
        assertEquals("Informatique", domain.getName());
    }
}