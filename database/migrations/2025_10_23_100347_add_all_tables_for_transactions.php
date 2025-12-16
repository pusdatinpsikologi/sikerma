<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('proposal_submissions', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->string('code', length: 10)->unique();
            $table->string('cooperation_area');
            $table->string('cooperation_activity');
            $table->timestamp('submission_response_deadline');
            $table->string('cooperation_name');
            $table->text('cooperation_scope');
            $table->string('cooperation_period_in_numeric');
            $table->string('cooperation_period_in_text');
            $table->string('funding_type');
            $table->decimal('cooperation_value', 30, 2)->nullable();
            $table->string('contract_type')->nullable();
            $table->string('latest_status')->default('Menunggu Persetujuan');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
            $table->index(['cooperation_name', 'latest_status'], 'proposal_submission_index');
        });

        Schema::create('proposal_submission_documents', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->string('name');
            $table->string('mime_type');
            $table->bigInteger('size');
            $table->text('url');
            $table->string('type');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('proposal_submission_accounts', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->string('status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
        });

        Schema::create('proposal_submission_person_in_charges', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
        });

        Schema::create('proposal_submission_approvals', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->string('approver_division')->default('ventura');
            $table->string('approver_email');
            $table->string('status')->default('Menunggu Persetujuan');
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
        });

        Schema::create('cooperative_contracts', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->string('code', length: 10)->unique();
            $table->string('reference_number')->nullable();
            $table->string('cooperation_area');
            $table->string('cooperation_activity');
            $table->timestamp('finalization_deadline');
            $table->string('cooperation_name');
            $table->text('cooperation_scope');
            $table->string('cooperation_period_in_numeric');
            $table->string('cooperation_period_in_text');
            $table->timestamp("start_date");
            $table->timestamp('end_date');
            $table->string('undersigned_parties_from_university');
            $table->string('university_position');
            $table->string('undersigned_parties_from_partner');
            $table->string('partner_position');
            $table->text('latest_draft_contract');
            $table->string('contract_type');
            $table->string('funding_type');
            $table->string('cooperation_value')->nullable();
            $table->string('implementer')->nullable();
            $table->string('pic_implementer')->nullable();
            $table->string('latest_status')->default('Review');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
            $table->index(['reference_number', 'cooperation_name', 'latest_status'], 'cooperative_contract_index');
        });

        Schema::create('cooperative_contract_accounts', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->string('status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
        });

        Schema::create('cooperative_contract_approvals', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->string('approver_division')->default('ventura');
            $table->string('approver_email');
            $table->string('status')->default('Review');
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
        });

        Schema::create('cooperative_contract_documents', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->string('version_name');
            $table->text('notes')->nullable();
            $table->string('status')->default('draft');
            $table->string('name');
            $table->string('mime_type');
            $table->bigInteger('size');
            $table->text('url');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('contract_payment_terms', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->string('name');
            $table->decimal('amount', 30, 2);
            $table->decimal('paid_amount', 30, 2)->nullable();
            $table->timestamp('due_date');
            $table->text('proof_of_payment')->nullable();
            $table->string('status')->default('Belum Lunas');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('activities', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->unsignedBigInteger('partner_id')->nullable();
            $table->foreign('partner_id')->references('id')->on('partners');
            $table->string('code', length: 10)->unique();
            $table->string('name');
            $table->timestamp('start_date');
            $table->timestamp('end_date');
            $table->string('status')->default('Belum Dimulai');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
            $table->index(['name', 'status'], 'activity_index');
        });

        Schema::create('activity_accounts', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('activity_id')->nullable();
            $table->foreign('activity_id')->references('id')->on('activities');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->string('status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
        });

        Schema::create('activity_work_lists', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('activity_id')->nullable();
            $table->foreign('activity_id')->references('id')->on('activities');
            $table->string('name');
            $table->string('status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('activity_work_attachments', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('activity_work_list_id')->nullable();
            $table->foreign('activity_work_list_id')->references('id')->on('activity_work_lists');
            $table->string('name');
            $table->string('mime_type');
            $table->bigInteger('size');
            $table->text('url');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('activity_documentations', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('activity_id')->nullable();
            $table->foreign('activity_id')->references('id')->on('activities');
            $table->string('name');
            $table->string('mime_type');
            $table->bigInteger('size');
            $table->text('url');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('activity_evaluations', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('activity_id')->nullable();
            $table->foreign('activity_id')->references('id')->on('activities');
            $table->text('implementation_results')->nullable();
            $table->jsonb('evaluator')->nullable();
            $table->jsonb('reviews')->nullable();
            $table->text('notes')->nullable();
            $table->text('suggestions')->nullable();
            $table->float('final_result')->nullable();
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('notifications', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->string('type');
            $table->string('title');
            $table->text('body');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
            $table->index(['type', 'title'], 'notification_index');
        });

        Schema::create('notifications_users', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('notification_id')->nullable();
            $table->foreign('notification_id')->references('id')->on('notifications');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proposal_submissions');
        Schema::dropIfExists('proposal_submission_approvals');
        Schema::dropIfExists('cooperative_contracts');
        Schema::dropIfExists('cooperative_contract_approvals');
        Schema::dropIfExists('cooperation_contract_documents');
        Schema::dropIfExists('contract_payment_terms');
        Schema::dropIfExists('activities');
        Schema::dropIfExists('activity_work_lists');
        Schema::dropIfExists('activity_work_attachments');
        Schema::dropIfExists('activity_documentations');
        Schema::dropIfExists('activity_evaluations');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('notifications_users');
    }
};
