package license.tool;

import com.fasterxml.jackson.databind.ObjectMapper;

import java.nio.file.Files;
import java.nio.file.Path;
import java.security.KeyFactory;
import java.security.PrivateKey;
import java.security.Signature;
import java.security.spec.PKCS8EncodedKeySpec;
import java.util.Base64;

public class LicenseGenerator {

    public static void main(String[] args) throws Exception {

        License license = new License();

        license.setCustomer("Abeymanne Gems");

        license.setMachineHash("9c0a6d3720b23e530e36e067f8aa5af4aa0da68ba0b997c63fd79a945efa9693");

        license.setExpiryDate("2080-12-31");

        String payload = license.getCustomer() + "|" + license.getMachineHash() + "|" + license.getExpiryDate();

        PrivateKey privateKey = loadPrivateKey();

        Signature signature = Signature.getInstance("SHA256withRSA");

        signature.initSign(privateKey);

        signature.update(payload.getBytes());

        license.setSignature(Base64.getEncoder().encodeToString(signature.sign()));

        ObjectMapper mapper = new ObjectMapper();

        mapper.writerWithDefaultPrettyPrinter().writeValue(new java.io.File("license.dat"), license);

        System.out.println("license.dat generated");
    }

    private static PrivateKey loadPrivateKey() throws Exception {

        String key = Files.readString(Path.of("private.key"));

        byte[] decoded = Base64.getDecoder().decode(key);

        PKCS8EncodedKeySpec spec = new PKCS8EncodedKeySpec(decoded);

        return KeyFactory.getInstance("RSA").generatePrivate(spec);
    }
}
