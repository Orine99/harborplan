package com.orine.harborplan.auth;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.orine.harborplan.user.User;
import com.orine.harborplan.user.UserRepository;
import com.orine.harborplan.user.UserResponse;

import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
         private final  UserRepository userRepository;
         private final PasswordEncoder passwordEncoder;
         private final JwtService jwtService;

         public  AuthService(UserRepository userRepository , PasswordEncoder passwordEncoder, JwtService jwtService){
                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
                this.jwtService = jwtService;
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


          @Transactional(readOnly = true)
          public AuthResponse login(LoginRequest request){
            String email = request.email().trim().toLowerCase();

            User user = userRepository.findByEmail(email);
            if (user == null) {
                throw new InvalidCredentialsException();
            }

            if(!passwordEncoder.matches(request.password(),user.getPasswordHash())){
                throw new InvalidCredentialsException();
            }

            String token = jwtService.generateToken(user);
             return new AuthResponse(token, "Bearer", jwtService.getExpirationSeconds(), UserResponse.from(user));

          }

         
}
