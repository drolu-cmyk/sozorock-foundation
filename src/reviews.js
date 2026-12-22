import securityReviewNo1 from "./reviews/security-review-no-1.json" with { type: "json" };
import securityReviewNo2 from "./reviews/security-review-no-2.json" with { type: "json" };

export const securityReviews = [securityReviewNo2, securityReviewNo1].sort((a, b) => b.dateMachine.localeCompare(a.dateMachine));
