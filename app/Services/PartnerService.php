<?php

namespace App\Services;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Response\ListPartnerDTO;
use App\Repository\PartnerRepository;

class PartnerService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly PartnerRepository $partnerRepository) {}

    public function addPartner(AddPartnerDTO $dto): ?ListPartnerDTO
    {
        $newPartner = $this->partnerRepository->insertPartner($dto);
        return ListPartnerDTO::fromModel($newPartner);
    }

    public function getAllPartner(): array
    {
        $partners = $this->partnerRepository->getListofPartner();
        return ListPartnerDTO::fromCollection($partners);
    }
}
