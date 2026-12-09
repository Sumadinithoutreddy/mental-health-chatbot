from collections import defaultdict, deque
from threading import Lock
from time import monotonic
from math import ceil
from fastapi import HTTPException

request_history = defaultdict(deque)
lock = Lock()


def check_rate_limit(key: str, limit: int, window: int = 60):

    with lock:
        current_time = monotonic()

        # Remove expired records
        for old_key in list(request_history):
            history = request_history[old_key]

            while history and current_time - history[0] >= window:
                history.popleft()

            if not history:
                del request_history[old_key]

        history = request_history[key]

        # Check request limit
        if len(history) >= limit:
            retry_after = max(
                1, ceil(window - (current_time - history[0]))
            )

            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please try again later.",
                headers={"Retry-After": str(retry_after)}
            )

        # Record new request
        history.append(current_time)