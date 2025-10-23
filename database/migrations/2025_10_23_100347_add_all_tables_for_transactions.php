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
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->string('code', length: 10);
            $table->string('cooperation_area');
            $table->string('cooperation_category');
            $table->timestamp('submission_response_deadline');
            $table->string('cooperation_name');
            $table->text('cooperation_scope');
            $table->string('cooperation_period');
            $table->string('funding_sources');
            $table->string('cooperation_value');
            $table->text('documents');
            $table->jsonb('attachments');
            $table->string('latest_status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('proposal_submission_approvals', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->string('approver_division');
            $table->string('status');
            $table->text('notes');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
        });

        Schema::create('cooperative_contracts', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('proposal_submission_id')->nullable();
            $table->foreign('proposal_submission_id')->references('id')->on('proposal_submissions');
            $table->string('code', length: 10);
            $table->string('reference_number');
            $table->string('cooperation_area');
            $table->string('cooperation_category');
            $table->timestamp('submission_response_deadline');
            $table->string('cooperation_name');
            $table->text('cooperation_scope');
            $table->timestamp("start_date");
            $table->string('end_date');
            $table->jsonb('undersigned_parties');
            $table->string('cooperation_period');
            $table->string('funding_sources');
            $table->string('cooperation_value');
            $table->string('latest_status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('cooperative_contract_approvals', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->string('approver_division');
            $table->string('status');
            $table->text('notes');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
        });

        Schema::create('cooperation_contract_documents', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->string('version_name');
            $table->text('file');
            $table->text('notes');
            $table->string('status')->default('draft');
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
            $table->decimal('amount', 30, 20);
            $table->timestamp('due_date');
            $table->string('status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('cooperative_contract_id')->nullable();
            $table->foreign('cooperative_contract_id')->references('id')->on('cooperative_contracts');
            $table->string('name');
            $table->timestamp('start_date');
            $table->timestamp('end_date');
            $table->string('status');
            $table->jsonb('documentations');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('project_work_lists', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('project_id')->nullable();
            $table->foreign('project_id')->references('id')->on('projects');
            $table->string('name');
            $table->string('status');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('project_work_attachments', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('project_work_list_id')->nullable();
            $table->foreign('project_work_list_id')->references('id')->on('project_work_lists');
            $table->string('file_name');
            $table->string('mime_type');
            $table->bigInteger('size');
            $table->text('url');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('project_documentations', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('project_id')->nullable();
            $table->foreign('project_id')->references('id')->on('projects');
            $table->string('file_name');
            $table->string('mime_type');
            $table->bigInteger('size');
            $table->text('url');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
        });

        Schema::create('project_evaluations', function (Blueprint $table) {
            $table->id()->generatedAs()->always();
            $table->string('app_id', length: 15)->unique();
            $table->unsignedBigInteger('project_id')->nullable();
            $table->foreign('project_id')->references('id')->on('projects');
            $table->jsonb('evaluator');
            $table->text('implementation_results');
            $table->text('suggestions');
            $table->string('final_result');
            $table->timestamps();
            $table->string('created_by', length: 255)->nullable();
            $table->string('updated_by', length: 255)->nullable();
            $table->softDeletes('deleted_at');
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
        Schema::dropIfExists('projects');
        Schema::dropIfExists('project_work_lists');
        Schema::dropIfExists('project_work_attachments');
        Schema::dropIfExists('project_documentations');
        Schema::dropIfExists('project_evaluations');
    }
};
