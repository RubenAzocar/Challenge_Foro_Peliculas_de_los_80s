package com.forohub.eighties.infra.data;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.forohub.eighties.domain.topico.Topico;
import com.forohub.eighties.domain.topico.TopicoRepository;
import com.forohub.eighties.domain.usuario.Rol;
import com.forohub.eighties.domain.usuario.Usuario;
import com.forohub.eighties.domain.usuario.UsuarioRepository;

@Component
public class CargaDeDatos implements CommandLineRunner {

        @Autowired
        private UsuarioRepository usuarioRepository;

        @Autowired
        private TopicoRepository topicoRepository;

        @Autowired
        private PasswordEncoder passwordEncoder;

        @Override
        public void run(String... args) throws Exception {
                // Crear usuario administrador si no existe
                if (usuarioRepository.count() == 0) {
                        Usuario admin = new Usuario(null, "admin@forohub.com", passwordEncoder.encode("admin123"),
                                        "Administrador", "RetroCity", "N/A", "Fundador", Rol.ADMIN);
                        usuarioRepository.save(admin);

                        // Cargar tópicos iniciales (Posters 80s)
                        topicoRepository
                                        .save(new Topico("Regreso al futuro", "Hablemos de viajes en el tiempo.", admin,
                                                        "Sci-Fi 80s",
                                                        "assets/img/VOLVERL_AL_FUTURO.jpg"));

                        topicoRepository.save(
                                        new Topico("The Terminator", "Skynet y la resistencia.", admin, "Acción 80s",
                                                        "assets/img/TERMINATOR.jpg"));

                        topicoRepository.save(new Topico("E.T. El Extraterrestre", "Mi casa, mi teléfono.", admin,
                                        "Familiar 80s",
                                        "assets/img/ET.jpg"));

                        topicoRepository.save(new Topico("Blade Runner", "Lágrimas en la lluvia.", admin, "Sci-Fi 80s",
                                        "assets/img/BLADERUNNER.jpg"));
                }
        }
}
