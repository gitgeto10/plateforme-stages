package com.stageplatform.controller;

import com.stageplatform.service.candidature.CandidatureService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("Tests du contrôleur Candidature")
class CandidatureControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CandidatureService candidatureService;

    @Test
    @WithMockUser
    @DisplayName("Récupérer les candidatures d'un étudiant")
    void testGetCandidaturesByAccount() throws Exception {
        when(candidatureService.getCandidaturesByAccountId(1L))
            .thenReturn(new ArrayList<>());

        mockMvc.perform(get("/api/candidature/mes/1"))
                .andExpect(status().isOk());
    }
}