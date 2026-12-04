defmodule HelloWeb.HealthController do
  use HelloWeb, :controller

  def show(conn, _params), do: text(conn, "ok")
end
