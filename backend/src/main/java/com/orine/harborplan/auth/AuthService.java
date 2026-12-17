package com.orine.harborplan.auth;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.orine.harborplan.user.User;
import com.orine.harborplan.user.UserRepository;
import com.orine.harborplan.user.UserResponse;

import jakarta.transaction.Transactional;

@Service
public class AuthService {
         private final  UserRepository userRepository;
         private final PasswordEncoder passwordEncoder;

         public  AuthService(UserRepository userRepository , PasswordEncoder passwordEncoder){
                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
         }


         @Transactional 
         public UserResponse register(RegisterRequest request){
            String email = request.email().trim().toLowerCase();

            if(userRepository.existsByEmail(email)){
                throw new EmailAlreadyUsedException(); 
            }

            String hash = passwordEncoder.encode(request.password());
            User user = new User(email, hash, request.displayName().trim());


           return UserResponse.from(userRepository.save(user));
         }

         
}
