package com.healthtracking.controller;

import com.healthtracking.dto.ApiResponse;
import com.healthtracking.dto.AuthResponse;
import com.healthtracking.dto.LoginRequest;
import com.healthtracking.dto.RegisterRequest;
import com.healthtracking.entity.User;
import com.healthtracking.repository.UserRepository;
import com.healthtracking.security.JwtService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email đã được sử dụng");
        }

        // Lấy role từ request, mặc định là USER nếu không chỉ định
        String roleName = request.getRole();
        if (roleName == null || roleName.trim().isEmpty()) {
            roleName = "USER";
        } else {
            roleName = roleName.toUpperCase();
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .gender(request.getGender())
                .height(request.getHeight())
                .weight(request.getWeight())
                .dateOfBirth(request.getDateOfBirth())
                .role(roleName)
                .locked(false)
                .build();

        userRepository.save(user);

        String token = jwtService.generateToken(user);
        AuthResponse response = AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole())
                .build();

        return ResponseEntity.ok(ApiResponse.success(response, "Đăng ký tài khoản thành công"));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = (User) authentication.getPrincipal();
        String token = jwtService.generateToken(user);

        AuthResponse response = AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole())
                .build();

        return ResponseEntity.ok(ApiResponse.success(response, "Đăng nhập thành công"));
    }

    /**
     * GET /auth/me — Kiểm tra token hợp lệ và lấy thông tin người dùng hiện tại.
     * Yêu cầu header: Authorization: Bearer <token>
     * Trả về 200 + thông tin user nếu token hợp lệ.
     * Trả về 401 nếu token sai hoặc hết hạn (tự động bởi Spring Security).
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<AuthResponse>> getCurrentUser(@AuthenticationPrincipal User currentUser) {
        if (currentUser == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Token không hợp lệ hoặc đã hết hạn"));
        }
        AuthResponse response = AuthResponse.builder()
                .email(currentUser.getEmail())
                .fullName(currentUser.getFullName())
                .role(currentUser.getRole())
                .build();
        return ResponseEntity.ok(ApiResponse.success(response, "Token hợp lệ — xác thực thành công"));
    }
}
