package ee.itful.backend.exception;

import ee.itful.backend.dto.error.CustomError;
import ee.itful.backend.dto.error.ValidationError;
import jakarta.validation.ConstraintViolationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@ControllerAdvice
public class GlobalExceptionHandler {

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ResponseBody
    @ExceptionHandler
    public CustomError handleError(Throwable e) {
        log.error("Unknown error, returning bad request http status", e);
        return new CustomError("error.unknown");
    }

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ResponseBody
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public CustomError handleValidationError(MethodArgumentNotValidException validationError) {
        log.error("MethodArgumentNotValidException error, returning bad request http status", validationError);
        List<ValidationError> errors = new ArrayList<>();

        errors.addAll(validationError.getBindingResult().getFieldErrors().stream()
                .map(fe -> new ValidationError(fe.getObjectName() + "." + fe.getField(), fe.getDefaultMessage()))
                .toList());

        errors.addAll(validationError.getBindingResult().getGlobalErrors().stream()
                .map(ge -> new ValidationError(ge.getObjectName(), ge.getDefaultMessage()))
                .toList());

        return new CustomError("error.validation", validationError.getMessage(), errors);
    }


    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ResponseBody
    @ExceptionHandler(ConstraintViolationException.class)
    public CustomError handleConstraintViolationException(ConstraintViolationException validationError) {
        log.error("ConstraintViolationException error, returning bad request http status", validationError);
        List<ValidationError> errors = new ArrayList<>();
        if (validationError.getConstraintViolations() != null) {
            errors = validationError.getConstraintViolations().stream()
                    .map(cv -> new ValidationError(cv.getPropertyPath().toString(), cv.getMessage()))
                    .toList();
        }
        return new CustomError("error.validation", validationError.getMessage(), errors);
    }

}
