package ee.itful.backend.validation;

import lombok.Getter;

import java.util.regex.Pattern;

@Getter
public class IBAN {
    
    private static final Pattern IBAN_PATTERN = Pattern.compile("^[A-Z0-9]+$");
    private static final int MIN_LENGTH = 15;
    private static final int MAX_LENGTH = 34;
    
    private final String value;

    public IBAN(String iban) {
        if (iban == null) {
            throw new IllegalArgumentException("IBAN cannot be null");
        }
        
        String trimmedIban = iban.trim().toUpperCase();
        
        if (trimmedIban.isEmpty()) {
            throw new IllegalArgumentException("IBAN cannot be empty");
        }
        
        if (trimmedIban.length() < MIN_LENGTH || trimmedIban.length() > MAX_LENGTH) {
            throw new IllegalArgumentException(
                String.format("IBAN length must be between %d and %d characters", MIN_LENGTH, MAX_LENGTH));
        }
        
        if (!IBAN_PATTERN.matcher(trimmedIban).matches()) {
            throw new IllegalArgumentException("IBAN must contain only uppercase letters and numbers");
        }
        
        if (trimmedIban.length() < 2 || !Character.isLetter(trimmedIban.charAt(0)) || !Character.isLetter(trimmedIban.charAt(1))) {
            throw new IllegalArgumentException("IBAN must start with 2-letter country code");
        }
        
        this.value = trimmedIban;
    }
}
