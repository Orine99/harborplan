package com.orine.harborplan.user;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.orine.harborplan.auth.AuthenticatedUser;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {


    private final UserService userService;

    public UserController (UserService userService){
        this.userService = userService;
    }

    @GetMapping("/me")
    public UserResponse me (@AuthenticationPrincipal AuthenticatedUser currentUser){
        return userService.getById(currentUser.id());
    }
}
