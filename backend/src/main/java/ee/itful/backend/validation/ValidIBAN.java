package ee.itful.backend.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = IBANValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.ANNOTATION_TYPE})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidIBAN {
    
    String message() default "Invalid IBAN format";
    
    Class<?>[] groups() default {};
    
    Class<? extends Payload>[] payload() default {};
}
