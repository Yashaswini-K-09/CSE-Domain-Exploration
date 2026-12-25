package CampusConnectBackend;

public record ApplicationRequest(
    String studentUsn,
    Integer jobId
) {
}