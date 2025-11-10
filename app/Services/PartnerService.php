<?php

namespace App\Services;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Response\ListPartnerDTO;
use App\DTO\Response\SinglePartnerDTO;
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
        return ListPartnerDTO::fromModel($newPartner);
    }

    public function getAllPartnerForDropdoown(?string $search): array
    {
        $partners = $this->partnerRepository->getListofPartnerForDropdown($search);
        return ListPartnerDTO::fromCollection($partners);
    }

    public function getPartnerByID(string $app_id): SinglePartnerDTO
    {
        $partner = $this->partnerRepository->getPartnerByID($app_id);
        return SinglePartnerDTO::fromModel($partner);
    }
}
