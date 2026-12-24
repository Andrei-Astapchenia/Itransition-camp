using _4task.Model;
using _4task.Operations;

namespace _4task.Services
{
    public class GameService
    {
        private readonly HmacService hmacService;
        private readonly GameRules gameRules;
        private GameState? gameState;

        public GameService(HmacService hmacService, GameRules gameRules)
        {
            this.hmacService = hmacService;
            this.gameRules = gameRules;
        }
        public GameStart StartGame(List<string> choices) {
            if (choices.Count % 2 == 0  || choices.Count < 3) throw new ArgumentException("number of options must be odd and more than 3");
            int computerChoiceIndex = Random.Shared.Next(choices.Count);
            string computerChoice=choices[computerChoiceIndex];
            var (key, hmac) = hmacService.FixedHonesty(computerChoice);
            gameState = new GameState(computerChoice, key, hmac, choices);
            return new GameStart(hmac, choices);
        }
        public GameResult? Play(int playerChoiceIndex)
        {
            if (gameState == null) return null;
            if (playerChoiceIndex>= gameState.Choices.Count|| playerChoiceIndex<0) return null;
            int computerChoiceIndex = gameState.Choices.IndexOf(gameState.ComputerChoice);
            string result = gameRules.GetResult(playerChoiceIndex, computerChoiceIndex, gameState.Choices.Count).ToString();
            return new GameResult(gameState.ComputerChoice, gameState.Key, result);
        }
    }
}
