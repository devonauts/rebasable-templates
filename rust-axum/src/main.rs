//! Rust Axum starter for Rebasable. Listens on $PORT (set by the platform).
use axum::{routing::get, Json, Router};
use serde_json::{json, Value};

async fn index() -> Json<Value> {
    Json(json!({
        "message": "Hello from Rust Axum on Rebasable",
        "service": std::env::var("REBASABLE_SERVICE_NAME").unwrap_or_default(),
    }))
}

async fn healthz() -> &'static str {
    "ok"
}

#[tokio::main]
async fn main() {
    let port = std::env::var("PORT").unwrap_or_else(|_| "3000".into());
    let app = Router::new().route("/", get(index)).route("/healthz", get(healthz));
    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{port}")).await.expect("bind");
    println!("listening on 0.0.0.0:{port}");
    axum::serve(listener, app)
        .with_graceful_shutdown(async {
            let _ = tokio::signal::ctrl_c().await;
        })
        .await
        .expect("server");
}
