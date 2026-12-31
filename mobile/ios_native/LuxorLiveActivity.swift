import ActivityKit
import Foundation

struct LuxorRenderAttributes: ActivityAttributes {
    struct ContentState: Codable, Hashable {
        var status: String
        var progress: Double
        var approvalRequired: Bool
    }
    var jobId: String
    var title: String
}
