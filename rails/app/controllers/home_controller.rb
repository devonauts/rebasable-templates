class HomeController < ApplicationController
  def index
    Visit.create!(path: request.path)
    @visits = Visit.count
  end
end
