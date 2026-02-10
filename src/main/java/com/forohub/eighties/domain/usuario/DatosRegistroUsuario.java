package com.forohub.eighties.domain.usuario;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record DatosRegistroUsuario(
        @NotBlank @Size(min = 3, max = 100) String nombre,
        @NotBlank @Email String email,
        @NotBlank String contrasena,
        @NotBlank String pais,
        @NotBlank String genero,
        @NotBlank @Size(max = 500) String razonUnirse) {
}
