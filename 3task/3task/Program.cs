using System.Numerics;
var builder = WebApplication.CreateBuilder(args);
var port = Environment.GetEnvironmentVariable("PORT") ?? "10000";
builder.WebHost.UseUrls($"http://0.0.0.0:{port}");
var app = builder.Build();

app.MapGet("/andrey_ostapchenya_gmail_com", (string x, string y) =>
{
    if (!BigInteger.TryParse(x, out BigInteger naturalX) || naturalX <= 0 || !BigInteger.TryParse(y, out BigInteger naturalY) || naturalY <= 0) return "NaN";

    BigInteger gcd = Gcd(naturalX, naturalY);
    BigInteger lcm = naturalX/gcd*naturalY;
    return lcm.ToString();
});

app.Run();

static BigInteger Gcd(BigInteger x, BigInteger y) {
    while (y != 0) {
        BigInteger denominator = y;
        y = x % y;
        x= denominator;
    }
    return x;
}
