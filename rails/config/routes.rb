Rails.application.routes.draw do
  # Health check used by Rebasable zero-downtime deploys (healthCheckPath: /up)
  get "up" => "rails/health#show", as: :rails_health_check

  root "home#index"
end
