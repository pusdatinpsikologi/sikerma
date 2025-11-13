import ProposalDetail from '@/components/proposal-detail';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ProposalSubmissionPreview() {
    const { proposal_submission } = usePage<SharedInterface>().props;
    return (
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <ProposalDetail
                        proposal={proposal_submission}
                        path={`/cooperative-contract/${proposal_submission.app_id}/add`}
                    >
                        <div className="flex items-center justify-center">
                            <img
                                src="/sikerma-logo-gray.svg"
                                alt="Sikerma Logo Gray"
                            />
                        </div>
                    </ProposalDetail>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Dashboard
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
