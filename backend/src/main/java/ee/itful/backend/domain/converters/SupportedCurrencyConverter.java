package ee.itful.backend.domain.converters;

import ee.itful.backend.domain.SupportedCurrency;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;


@Converter(autoApply = true)
public class SupportedCurrencyConverter implements AttributeConverter<SupportedCurrency, String> {

    @Override
    public String convertToDatabaseColumn(SupportedCurrency currency) {
        if (currency == null) {
            return null;
        }
        return currency.name();
    }

    @Override
    public SupportedCurrency convertToEntityAttribute(String currencyCode) {
        if (currencyCode == null || currencyCode.trim().isEmpty()) {
            return null;
        }
        
        try {
            return SupportedCurrency.valueOf(currencyCode.toUpperCase().trim());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid currency in database: " + currencyCode);
        }
    }
}
