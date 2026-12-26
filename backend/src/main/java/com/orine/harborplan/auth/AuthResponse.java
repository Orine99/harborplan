package com.orine.harborplan.auth;

import com.orine.harborplan.user.UserResponse;

public record AuthResponse(
   String accessToken,
   String tokenType,
   long expiresIn,
   UserResponse user
) {}
