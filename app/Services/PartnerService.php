<?php

namespace App\Services;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Request\AddPICDTO;
use App\DTO\Response\AllPICDTO;
use App\DTO\Response\ListPartnerDTO;
use App\DTO\Response\SinglePartnerDTO;
use App\DTO\Response\SinglePICDTO;
use App\Events\addPICEvent;
use App\Models\User;
use App\Repository\PartnerRepository;

class PartnerService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly PartnerRepository $partnerRepository) {}

    public function addPartner(AddPartnerDTO $dto): ListPartnerDTO
    {
        $newPartner = $this->partnerRepository->insertPartner($dto);
        $pic = User::where('partner_id', $newPartner->id)->first();
        event(new addPICEvent($pic));
        return ListPartnerDTO::fromModel($newPartner);
    }

    public function getAllPartnerForDropdown(?string $category, ?string $search): array
    {
        $partners = $this->partnerRepository->getListofPartnerForDropdown($category, $search);
        return ListPartnerDTO::fromCollection($partners);
    }

    public function getPartnerByID(string $app_id): SinglePartnerDTO
    {
        $partner = $this->partnerRepository->getPartnerByID($app_id);
        return SinglePartnerDTO::fromModel($partner);
    }

    public function getAllPIC(?string $id): ?array
    {
        $pic = $this->partnerRepository->getAllPIC($id);
        return AllPICDTO::fromCollection($pic);
    }

    public function addPIC(AddPICDTO $dto): SinglePICDTO
    {
        $newPIC = $this->partnerRepository->insertPIC($dto);
        event(new addPICEvent($newPIC));
        return SinglePICDTO::fromModel($newPIC);
    }

    public function deleteUser(string $id, ?string $partner_id = null)
    {
        $this->partnerRepository->deleteUser($id, $partner_id);
    }
}
