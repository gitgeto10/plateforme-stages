package com.stageplatform.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtTokenUtil jwtUtil;

    public JwtAuthenticationFilter(JwtTokenUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            try {
                Long accountId = jwtUtil.getAccountIdFromToken(token);
                String role = jwtUtil.getRoleFromToken(token);
                if (accountId != null) {
                    SimpleGrantedAuthority auth = role != null ? new SimpleGrantedAuthority(role) : new SimpleGrantedAuthority("USER");
                    UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(accountId, null, Collections.singleton(auth));
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                }
            } catch (Exception e) {
                // token invalide -> laisser filer sans authentification
            }
        }
        filterChain.doFilter(request, response);
    }
}
