// Go Fiber starter for Rebasable. Listens on $PORT (set by the platform).
package main

import (
	"log"
	"os"
	"time"

	"github.com/gofiber/fiber/v2"
)

func main() {
	app := fiber.New(fiber.Config{AppName: "rebasable-go-fiber"})
	started := time.Now()

	app.Get("/", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"message": "Hello from Go Fiber on Rebasable",
			"service": os.Getenv("REBASABLE_SERVICE_NAME"),
			"uptime":  time.Since(started).Round(time.Second).String(),
		})
	})
	app.Get("/healthz", func(c *fiber.Ctx) error { return c.SendString("ok") })

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	log.Fatal(app.Listen("0.0.0.0:" + port))
}
