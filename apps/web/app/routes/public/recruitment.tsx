import '~/styles/recruitment.css';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { SectionHeading } from '~/components/ui';
import { BrandLogo2 } from '~/components/layout/brand';
import { ProcessSteps } from '~/features/recruitment/components/process-steps';
import { TeamExplorer } from '~/features/recruitment/components/team-explorer';
import { pageMeta } from '~/lib/seo';

export const meta = () =>
  pageMeta(
    'Tuyển thành viên',
    'Tìm hiểu các ban hoạt động tại SACUTE, bao gồm Truyền thông, Hành chính - Văn phòng, Học tập, Hội thảo Kỹ năng và Nhà trọ - Việc làm.',
    '/recruitment',
  );
const faq = [
  [
    'SACUTE đang tuyển thành viên không?',
    'Hiện chưa có đợt tuyển thành viên được công bố trên website. Thời gian và đường dẫn đăng ký sẽ được cập nhật sau khi có xác nhận.',
  ],
  [
    'Điều kiện tham gia là gì?',
    'Bạn có thể xem yêu cầu công việc của từng ban ở phần giới thiệu phía trên. Điều kiện và hướng dẫn đăng ký của mỗi đợt tuyển sẽ được cập nhật khi có thông báo được xác nhận.',
  ],
  [
    'Mình có thể đăng ký ở đâu?',
    'Website hiện chưa tiếp nhận hồ sơ. Khi có đợt tuyển, hướng dẫn và kênh đăng ký chính thức sẽ được công bố tại trang này.',
  ],
  [
    'Thành viên sẽ tham gia những hoạt động nào?',
    'Mở từng ban để xem mô tả công việc, yêu cầu và quyền lợi theo nội dung tuyển thành viên được cung cấp tại trang này.',
  ],
];
export default function Recruitment() {
  return (
    <div className="page recruitment-page">
      <header className="recruitment-hero">
        <div className="recruitment-hero-copy">
          <p className="eyebrow">TRỞ THÀNH MỘT PHẦN CỦA SACUTE</p>
          <h1>
            Tuyển thành viên <span>SACUTE</span>
          </h1>
          <p>
            Tìm hiểu các ban hoạt động, khám phá công việc phù hợp với sở thích
            và cách bạn có thể đóng góp cho cộng đồng sinh viên.
          </p>
          <a className="button button-primary" href="#teams">
            Khám phá 5 ban
            <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <p className="recruitment-availability-note">
            Thời gian và cách đăng ký sẽ được cập nhật khi có thông báo chính
            thức.
          </p>
        </div>
        <div className="recruitment-hero-brand">
          <BrandLogo2 />
          <span>5 BAN · CÙNG TÌM HIỂU</span>
        </div>
      </header>

      <TeamExplorer />

      <section className="process-section">
        <div>
          <p className="eyebrow">BẠN CÓ THỂ THẮC MẮC</p>
          <h2>
            Câu hỏi thường gặp
          </h2>
          <p className="team-introduction">
            Chúng tôi đã tổng hợp một số câu hỏi thường gặp về việc tuyển thành viên
            tại SACUTE. Nếu bạn có thắc mắc khác, vui lòng liên hệ với chúng tôi.
          </p>
        </div>
        <div className="faq-list">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
          <div className="recruitment-contact">
            <p>Bạn muốn tìm hiểu thêm?</p>
            <Link className="text-link" to="/contact">
              Xem thông tin liên hệ <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
