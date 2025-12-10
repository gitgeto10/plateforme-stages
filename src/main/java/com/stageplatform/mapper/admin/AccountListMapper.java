package com.stageplatform.mapper.admin;

import com.stageplatform.controller.dto.AccountListDTO;
import com.stageplatform.model.Account;
import org.springframework.stereotype.Component;

@Component
public class AccountListMapper {

    public AccountListDTO toDTO(Account account) {
        if (account == null) {
            return null;
        }

        // Récupérer l'email depuis User
        String email = account.getUser() != null ? account.getUser().getEmailAddress() : null;
        String name = account.getUser() != null ? account.getUser().getName() : null;

        return new AccountListDTO(
            account.getId(),
            account.getLogin(),
            email, 
            account.getRole() != null ? account.getRole().getName() : null,
            account.isActive(),
            name,   
            email   
        );
    }
}