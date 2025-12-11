
package com.stageplatform.controller.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stageplatform.dto.auth.LoginRequest;
import java.util.Map;
import com.stageplatform.dto.auth.LoginResponse;
import com.stageplatform.security.JwtTokenUtil;
import com.stageplatform.service.auth.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", allowedHeaders = "*")  // ← CHANGEZ ICI : de "http://localhost:3000" à "*"
public class LoginController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtTokenUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        LoginResponse resp = authService.login(request);
        
        if (!resp.isSuccess()) {
            return ResponseEntity.status(401)
                .body(Map.of("message", resp.getMessage()));
        }
        
        // ✅ CONVERSION ICI
        String token = jwtUtil.generateToken(
            resp.getLogin(),     // username (String)
            resp.getRole(),      // role (String)
            resp.getAccountId()  // accountId (Long)
        );
                
        return ResponseEntity.ok(Map.of(
            "token", token, 
            "accountId", resp.getAccountId(),  // Garde Long
            "role", resp.getRole()
        ));
    }
}
