package license.tool;

public class License {
    private String customer;
    private String machineHash;
    private String expiryDate;
    private String signature;

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getMachineHash() {
        return machineHash;
    }

    public void setMachineHash(String machineHash) {
        this.machineHash = machineHash;
    }

    public String getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(String expiryDate) {
        this.expiryDate = expiryDate;
    }

    public String getSignature() {
        return signature;
    }

    public void setSignature(String signature) {
        this.signature = signature;
    }
}
