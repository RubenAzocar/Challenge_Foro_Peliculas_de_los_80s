package com.forohub.eighties.domain.usuario;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Table(name = "usuarios")
@Entity(name = "Usuario")
@Getter
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
public class Usuario implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String email;
    private String contrasena;
    private String nombre;
    private String pais;
    private String genero;
    private String razonUnirse;

    @Enumerated(EnumType.STRING)
    private Rol rol;

    public Usuario(String email, String contrasenaEncodificada, String nombre, String pais, String genero,
            String razonUnirse) {
        this.email = email;
        this.contrasena = contrasenaEncodificada;
        this.nombre = nombre;
        this.pais = pais;
        this.genero = genero;
        this.razonUnirse = razonUnirse;
        this.rol = Rol.USER;
    }

    // Constructor completo para uso interno (CargaDeDatos)
    public Usuario(Long id, String email, String contrasena, String nombre, String pais, String genero,
            String razonUnirse, Rol rol) {
        this.id = id;
        this.email = email;
        this.contrasena = contrasena;
        this.nombre = nombre;
        this.pais = pais;
        this.genero = genero;
        this.razonUnirse = razonUnirse;
        this.rol = rol;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + rol.name()));
    }

    @Override
    public String getPassword() {
        return contrasena;
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
