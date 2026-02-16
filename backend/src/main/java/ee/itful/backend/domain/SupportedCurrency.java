package ee.itful.backend.domain;

import lombok.Getter;

import java.util.Currency;

@Getter
public enum SupportedCurrency {
    USD(Currency.getInstance("USD")),
    EUR(Currency.getInstance("EUR")),
    GBP(Currency.getInstance("GBP")),
    JPY(Currency.getInstance("JPY")),
    CNY(Currency.getInstance("CNY")),
    AUD(Currency.getInstance("AUD")),
    CAD(Currency.getInstance("CAD")),
    CHF(Currency.getInstance("CHF")),
    INR(Currency.getInstance("INR")),
    RUB(Currency.getInstance("RUB")),
    BRL(Currency.getInstance("BRL")),
    MXN(Currency.getInstance("MXN")),
    KRW(Currency.getInstance("KRW")),
    SGD(Currency.getInstance("SGD")),
    HKD(Currency.getInstance("HKD")),
    NOK(Currency.getInstance("NOK")),
    SEK(Currency.getInstance("SEK")),
    NZD(Currency.getInstance("NZD")),
    TRY(Currency.getInstance("TRY")),
    ZAR(Currency.getInstance("ZAR"));


    private final Currency currency;

    SupportedCurrency(Currency currency) {
        this.currency = currency;
    }

    public String getCurrencyCode() {
        return currency.getCurrencyCode();
    }

    public String getSymbol() {
        return currency.getSymbol();
    }
}
