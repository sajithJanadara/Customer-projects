package license.tool;

import java.nio.file.Files;
import java.nio.file.Path;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.util.Base64;

public class GenerateKeys {

    public static void main(String[] args) throws Exception {

        KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA");

        generator.initialize(4096);

        KeyPair pair = generator.generateKeyPair();

        Files.writeString(Path.of("private.key"), Base64.getEncoder().encodeToString(pair.getPrivate().getEncoded()));

        Files.writeString(Path.of("public.key"), Base64.getEncoder().encodeToString(pair.getPublic().getEncoded()));

        System.out.println("Done");
    }
}
