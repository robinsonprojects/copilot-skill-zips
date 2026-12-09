# Fictional supply request procedure v1

- **§1.** A requester submits a supply request to the coordinator. The coordinator reviews its required fields.
- **§2.** If all required fields are complete, send the request to the approval decision. If information is missing, return it to the requester for correction. The requester resubmits the request for the same completeness review.
- **§3.** If the reviewer approves, the coordinator logs approval and closes the request as approved. If the reviewer declines, the coordinator closes it as declined.
- **§4.** If the approval service is unavailable, record the outage in the status log. This section does not specify who owns the next approval attempt or how the request resumes.
