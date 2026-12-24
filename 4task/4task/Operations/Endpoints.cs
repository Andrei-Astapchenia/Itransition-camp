using _4task.Model;
using _4task.Services;

namespace _4task.Operations
{
    public static class Endpoints
    {
        public static void MapEndpoints(this WebApplication app)
        {
            var group = app.MapGroup("/api/game");
            group.MapPost("/start", (GameRequest request, GameService service) =>
            {
                if (request.Choices.Count < 3 || request.Choices.Count % 2 == 0) return Results.BadRequest("The number of options must be odd and more than 3");
                var game = service.StartGame(request.Choices);
                return Results.Ok(game);
            });
            group.MapPost("/play", (PlayerRequest request, GameService service) =>
            {
                var result = service.Play(request.PlayerChoice);
                return result != null ? Results.Ok(result) : Results.BadRequest("Invalid choice");
            });
        }
    }
}
