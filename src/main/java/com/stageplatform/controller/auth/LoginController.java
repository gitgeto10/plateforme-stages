
package com.stageplatform.controller.auth;

import com.stageplatform.dto.auth.LoginRequest;
import com.stageplatform.dto.auth.LoginResponse;
import com.stageplatform.service.auth.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // port React
public class LoginController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
