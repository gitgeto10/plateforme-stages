
package com.stageplatform.controller.auth;

import com.stageplatform.dto.auth.LoginRequest;
import com.stageplatform.service.auth.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class LoginController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {
        boolean success = authService.login(request);
        return success ? "Connexion réussie" : "Identifiants invalides";
    }
}
