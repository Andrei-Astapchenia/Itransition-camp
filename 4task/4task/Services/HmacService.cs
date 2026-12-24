using System.Security.Cryptography;
using System.Text;
namespace _4task.Operations
{
    public class HmacService
    {
        public (string Key, string Value) FixedHonesty(string choice)
        {
            byte[] keybytes = RandomNumberGenerator.GetBytes(32);
            string key = Convert.ToHexString(keybytes).ToLowerInvariant();
            string value = GenerateHmac(key, choice);
            return (key, value);
        }
        public string GenerateHmac(string key, string message) 
        {
            using var hmac=new HMACSHA256(Encoding.UTF8.GetBytes(key));
            byte[] hash =hmac.ComputeHash(Encoding.UTF8.GetBytes(message));
            return Convert.ToHexString(hash).ToLowerInvariant();
        }
    }
}
