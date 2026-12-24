using System;
namespace _4task.Operations
{
    public class GameRules
    {
        public enum Result
        {
            Draw=0,
            Win=1,
            Lose=-1
        }
        public Result GetResult(int playerChoice, int computerChoice, int countPossibleChoices)
        {
            if (playerChoice == computerChoice) return Result.Draw;
            int variationsInteractions = (countPossibleChoices - 1) / 2;
            int zoneInteract = (playerChoice - computerChoice + countPossibleChoices) % countPossibleChoices;// strict forward direction
            return zoneInteract<=variationsInteractions ? Result.Win : Result.Lose;
        }
    }
}
