package com.forohub.eighties.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.util.UriComponentsBuilder;

import com.forohub.eighties.domain.usuario.DatosRegistroUsuario;
import com.forohub.eighties.domain.usuario.Usuario;
import com.forohub.eighties.domain.usuario.UsuarioRepository;

import jakarta.transaction.Transactional;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping
    @Transactional
    public ResponseEntity<Void> registrarUsuario(@RequestBody @Valid DatosRegistroUsuario datos,
            UriComponentsBuilder uriBuilder) {
        var usuario = new Usuario(
                datos.email(),
                passwordEncoder.encode(datos.contrasena()),
                datos.nombre(),
                datos.pais(),
                datos.genero(),
                datos.razonUnirse());

        usuarioRepository.save(usuario);

        var uri = uriBuilder.path("/usuarios/{id}").buildAndExpand(usuario.getId()).toUri();
        return ResponseEntity.created(uri).build();
    }
}
