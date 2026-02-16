package ee.itful.backend.dto.error;

import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Setter
@Getter
public class CustomError {
    private String errorKey;
    private String errorMessage;
    private List<ValidationError> validationErrors;

    public CustomError(String key) {
        this(key, "", new ArrayList<>());
    }

    public CustomError(String key, String message, List<ValidationError> validationErrors) {
        this.errorKey = key;
        this.errorMessage = message;
        this.validationErrors = validationErrors;
    }
}
