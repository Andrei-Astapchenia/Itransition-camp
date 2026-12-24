namespace _4task.Model
{
    public record GameStart(string Hmac, List<string> Choices);
    public record PlayerRequest(int PlayerChoice);
    public record GameRequest(List<string> Choices);
    public record GameResult(string ComputerChoice, string Key, string result);
    public record GameState(string ComputerChoice, string Key, string Hmac, List<string> Choices);
}
